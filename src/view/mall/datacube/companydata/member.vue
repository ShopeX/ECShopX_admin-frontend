<!--
  Copyright © ShopeX （http://www.shopex.cn）. All rights reserved.
  See LICENSE file for license details.
-->

<template>
  <SpPage>
    <!-- <el-form label-width="100px">
      <el-form-item label="选择日期范围">
        <el-col :span="12">
          <el-date-picker
            v-model="vdate"
            type="daterange"
            alue-format="yyyy-MM-dd"
            align="right"
            unlink-panels
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 100%"
            :picker-options="pickerOptions"
            value-format="yyyy-MM-dd"
            @change="dateChange"
          />
        </el-col>
      </el-form-item>
    </el-form> -->
    <SpFilterForm :model="params" @onSearch="getCompanyDataList(activeName)" @onReset="onReset">
      <SpFilterFormItem prop="vdate" :label="$t('6bed2575.12bf61')">
        <el-date-picker
          v-model="params.vdate"
          type="daterange"
          alue-format="yyyy-MM-dd"
          align="right"
          unlink-panels
          clearable
          :range-separator="$t('6bed2575.981cbe')"
          :start-placeholder="$t('6bed2575.b44c0f')"
          :end-placeholder="$t('6bed2575.1d468b')"
          style="width: 100%"
          :picker-options="pickerOptions"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"
          @change="dateChange"
        />
      </SpFilterFormItem>
    </SpFilterForm>
    <el-tabs
      v-if="$route.path.indexOf('editor') === -1"
      v-model="activeName"
      type="border-card"
      @tab-click="handleClick"
    >
      <el-tab-pane :label="$t('6bed2575.e3c2e0')" name="member_count">
        <section>
          <canvas id="member_count" height="120" />
        </section>
      </el-tab-pane>
    </el-tabs>
    <template>
      <el-table :data="allListData" stripe border style="width: 100%">
        <el-table-column prop="count_date" :label="$t('6bed2575.4ff1e7')" fixed />
        <el-table-column prop="member_count" :label="$t('6bed2575.e3c2e0')" />
      </el-table>
    </template>
  </SpPage>
</template>
<script>
import { mapGetters } from 'vuex'
import chart from 'chart.js'
import { getCompanyData } from '../../../../api/datacube'
import { i18n } from '@/i18n'
export default {
  data() {
    return {
      loading: true,
      activeName: 'member_count',
      params: {
        start: '',
        end: '',
        vdate: ''
      },
      allListData: [],
      dataTimeArr: [],
      dataInfo: {
        member_count: {
          label: i18n.t('6bed2575.e3c2e0'),
          data_list: [],
          total_num: 0
        }
      },
      chartColors: {
        red: 'rgb(255, 99, 132)',
        orange: 'rgb(255, 159, 64)',
        yellow: 'rgb(255, 205, 86)',
        green: 'rgb(75, 192, 192)',
        blue: 'rgb(54, 162, 235)',
        purple: 'rgb(153, 102, 255)',
        grey: 'rgb(201, 203, 207)'
      },
      pickerOptions: {
        shortcuts: [
          {
            text: i18n.t('6bed2575.56ee10'),
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              end.setTime(end.getTime() - 3600 * 1000 * 24 * 1)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: i18n.t('6bed2575.335dfc'),
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              end.setTime(end.getTime() - 3600 * 1000 * 24 * 1)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: i18n.t('6bed2575.d96eb4'),
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
              end.setTime(end.getTime() - 3600 * 1000 * 24 * 1)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      }
    }
  },
  mounted() {
    this.onReset()
  },
  methods: {
    onReset() {
      var start = new Date()
      var end = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      end.setTime(end.getTime() - 3600 * 1000 * 24 * 1)
      const format = (d) =>
        `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d
          .getDate()
          .toString()
          .padStart(2, '0')}`
      this.params.vdate = [format(start), format(end)]
      this.getCompanyDataList(this.activeName)
    },
    handleClick(tab, event) {
      this.chartInit(tab.name)
    },
    dateChange(val) {
      if (!val || val.length !== 2) {
        this.params.start = ''
        this.params.end = ''
        return
      }
      this.params.start = val[0]
      this.params.end = val[1]
      // this.getCompanyDataList(this.activeName)
    },
    getCompanyDataList(pane_name) {
      if (!this.params.vdate || this.params.vdate.length !== 2) {
        return
      }
      this.dataTimeArr = []
      this.dataInfo.member_count.data_list = []
      this.dataInfo.member_count.total_num = 0
      let params = { start: this.params.vdate[0], end: this.params.vdate[1] }
      getCompanyData(params)
        .then((res) => {
          this.allListData = res.data.data.list
          let companyDataList = res.data.data.list
          for (var key in companyDataList) {
            this.dataTimeArr.push(companyDataList[key].count_date)
            this.dataInfo.member_count.data_list.push(companyDataList[key].member_count)
            this.dataInfo.member_count.total_num += Number(companyDataList[key].member_count)
          }
          this.loading = false
          if (pane_name) {
            // 首次加载
            this.$nextTick(() => {
              this.chartInit(pane_name)
            })
          }
        })
        .catch((error) => {
          this.$message({
            type: 'error',
            message: this.$t('6bed2575.5b0398')
          })
        })
    },
    chartInit(pane_name) {
      var config = {
        type: 'line',
        data: {
          labels: this.dataTimeArr,
          datasets: [
            {
              label: this.dataInfo[pane_name].label,
              backgroundColor: this.chartColors.grey,
              borderColor: this.chartColors.red,
              data: this.dataInfo[pane_name].data_list,
              fill: false
            }
          ]
        },
        options: {
          responsive: true,
          title: {
            display: true,
            text: this.$t('6bed2575.2ab764') + this.dataInfo[pane_name].total_num + ')'
          },
          tooltips: {
            mode: 'index',
            intersect: true
          },
          hover: {
            mode: 'nearest',
            intersect: true
          },
          scales: {
            xAxes: [
              {
                display: true,
                scaleLabel: {
                  display: true,
                  labelString: ''
                }
              }
            ],
            yAxes: [
              {
                display: true,
                scaleLabel: {
                  display: false
                }
              }
            ]
          }
        }
      }
      var ctx = document.getElementById(pane_name).getContext('2d')
      window.myLine = new Chart(ctx, config)
    }
  }
}
</script>
