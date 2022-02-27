<template>
  <div class="list-container">
    <el-divider>展示所有已添加好的楼盘信息，可操作查询</el-divider>
    <vab-query-form>
      <vab-query-form-left-panel>
        <!-- <el-button icon="el-icon-plus" type="primary" @click="handleAdd">
          添加
        </el-button>
        <el-button icon="el-icon-delete" type="danger" @click="handleDelete">
          删除
        </el-button>
        <el-button type="primary" @click="testMessage">baseMessage</el-button>
        <el-button type="primary" @click="testALert">baseAlert</el-button>
        <el-button type="primary" @click="testConfirm">baseConfirm</el-button> -->
        <el-button type="primary" @click="testNotify">通知</el-button>
      </vab-query-form-left-panel>
      <vab-query-form-right-panel>
        <el-form
          ref="form"
          :model="queryForm"
          :inline="true"
          @submit.native.prevent
        >
          <el-form-item>
            <el-input v-model="queryBean.floorName" placeholder="楼盘名称" />
          </el-form-item>
          <el-form-item>
            <el-button
              icon="el-icon-search"
              type="primary"
              native-type="submit"
              @click="handleQuery"
            >
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </vab-query-form-right-panel>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
      :height="height"
      @selection-change="setSelectRows"
      @sort-change="tableSortChange"
    >
      <!-- <el-table-column
        show-overflow-tooltip
        type="selection"
        width="55"
      ></el-table-column> -->
      <!-- <el-table-column show-overflow-tooltip label="序号" width="95">
        <template #default="scope">
          {{ scope.$index + 1 }}
        </template>
      </el-table-column> -->
      <el-table-column
        show-overflow-tooltip
        prop="floorName"
        label="楼盘名称"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="开盘时间"
        prop="base.openingQuotation"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="装修情况"
        prop="base.renovationCondition"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="预售证"
        prop="base.preSaleCertificate"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="建筑类别"
        prop="base.buildingCategory"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="物业类型"
        prop="base.propertyType"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="售楼地址"
        prop="base.salesAddress"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="项目地址"
        prop="base.address"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="销售状态"
        prop="estateStatus"
      ></el-table-column>
      <!-- <el-table-column show-overflow-tooltip label="头像">
        <template #default="{ row }">
          <el-image
            v-if="imgShow"
            :preview-src-list="imageList"
            :src="row.img"
          ></el-image>
        </template>
      </el-table-column> -->
      <!-- <el-table-column
        show-overflow-tooltip
        label="点击量"
        prop="pageViews"
        sortable
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="状态">
        <template #default="{ row }">
          <el-tooltip
            :content="row.status"
            class="item"
            effect="dark"
            placement="top-start"
          >
            <el-tag :type="row.status | statusFilter">
              {{ row.status }}
            </el-tag>
          </el-tooltip>
        </template>
      </el-table-column>
       -->
      <!-- <el-table-column show-overflow-tooltip label="操作" width="180px">
        <template #default="{ row }">
          <el-button type="text" @click="handleEdit(row)">编辑</el-button>
          <el-button type="text" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    <el-pagination
      :background="background"
      :current-page="queryForm.pageNum"
      :layout="layout"
      :page-size="queryForm.pageSize"
      :total="total"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    ></el-pagination>
  </div>
</template>
<script>
  import { fetchBuildingList } from '@/api/building'
  export default {
    name: 'BuildingList',
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'gray',
          deleted: 'danger',
        }
        return statusMap[status]
      },
      // typeFilter(type) {
      //   return calendarTypeKeyValue[type]
      // },
    },
    data() {
      return {
        imgShow: true,
        list: [],
        imageList: [],
        listLoading: false,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        selectRows: '',
        elementLoadingText: '正在加载...',
        queryForm: {
          pageNum: 1,
          pageSize: 20,
          queryBean: {},
        },
        queryBean: { floorName: '' },
      }
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
    },
    mounted() {},
    methods: {
      tableSortChange() {
        const imageList = []
        this.$refs.tableSort.tableData.forEach((item, index) => {
          imageList.push(item.img)
        })
        this.imageList = imageList
      },
      setSelectRows(val) {
        this.selectRows = val
      },
      // handleAdd() {
      //   this.$refs['edit'].showEdit()
      // },
      // handleEdit(row) {
      //   this.$refs['edit'].showEdit(row)
      // },
      handleDelete(row) {
        if (row.id) {
          this.$baseConfirm('你确定要删除当前项吗', null, async () => {
            const { msg } = await doDelete({ ids: row.id })
            this.$baseMessage(msg, 'success')
            this.fetchData()
          })
        } else {
          if (this.selectRows.length > 0) {
            const ids = this.selectRows.map((item) => item.id).join()
            this.$baseConfirm('你确定要删除选中项吗', null, async () => {
              const { msg } = await doDelete({ ids: ids })
              this.$baseMessage(msg, 'success')
              this.fetchData()
            })
          } else {
            this.$baseMessage('未选中任何行', 'error')
            return false
          }
        }
      },
      handleSizeChange(val) {
        this.queryForm.pageSize = val
        this.fetchData()
      },
      handleCurrentChange(val) {
        this.queryForm.pageNum = val
        this.fetchData()
      },
      handleQuery() {
        this.queryForm.pageNum = 1
        if (this.queryBean.floorName == '') {
          this.queryForm.queryBean = {}
        } else {
          this.queryForm.queryBean = this.queryBean
        }
        this.fetchData()
      },
      async fetchData() {
        this.listLoading = true
        // const
        const { data } = await fetchBuildingList(this.queryForm)
        const { body, message } = data
        if (message == '成功') {
          const { data, totalSize } = body
          this.total = totalSize
          this.list = data
          this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
          console.log(data)
        }
        // this.list.floorId = data.floorId
        // this.list.floorName = data.floorName
        // const imageList = []
        // data.forEach((item, index) => {
        //   imageList.push(item.img)
        // })
        // this.imageList = imageList
        // setTimeout(() => {

        // }, 100)
        this.listLoading = false
      },
      testNotify() {
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
      },
    },
  }
</script>
